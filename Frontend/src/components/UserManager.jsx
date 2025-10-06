import React, { useEffect, useState, useMemo } from 'react'
import axios from 'axios'
import Pagination from './Pagination'
import {
  Box,
  Button,
  HStack,
  Input,
  VStack,
  IconButton,
  useToast,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  FormControl,
  FormLabel,
  Container,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  Text,
  Flex,
} from '@chakra-ui/react'
import { AddIcon, RepeatIcon, DeleteIcon } from '@chakra-ui/icons'

const API = 'https://dummyjson.com/users'

export default function UserDashboard() {
  const [apiUsers, setApiUsers] = useState([])
  const [localUsers, setLocalUsers] = useState(() => {
    const stored = localStorage.getItem("localUsers")
    return stored ? JSON.parse(stored) : []
  })
  const [loading, setLoading] = useState(false)
  const [q, setQ] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(null)
  const [newUser, setNewUser] = useState({
    firstName: '',
    lastName: '',
    company: '',
    role: '',
    country: ''
  })
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 7

  const toast = useToast()

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const res = await axios.get(API)
      setApiUsers(res.data.users || [])
    } catch (err) {
      console.error(err)
      toast({ title: 'Error fetching users', status: 'error', duration: 4000 })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchUsers() }, [])

  useEffect(() => {
    if (localUsers.length > 0) {
      localStorage.setItem("localUsers", JSON.stringify(localUsers))
    } else {
      localStorage.removeItem("localUsers")
    }
  }, [localUsers])

  const combinedUsers = useMemo(() => [...localUsers, ...apiUsers], [localUsers, apiUsers])

  const filtered = useMemo(() => {
    if (!q.trim()) return combinedUsers
    const s = q.toLowerCase()
    return combinedUsers.filter(u => {
      const name = `${u.firstName || ''} ${u.lastName || ''}`.toLowerCase()
      const company = (u.company && u.company.name) ? u.company.name.toLowerCase() : (u.company || '').toLowerCase()
      const role = (u.role || '').toLowerCase()
      const country = (u.address && u.address.country) ? u.address.country.toLowerCase() : (u.country || '').toLowerCase()
      return name.includes(s) || company.includes(s) || role.includes(s) || country.includes(s)
    })
  }, [combinedUsers, q])

  const totalPages = Math.ceil(filtered.length / pageSize)
  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return filtered.slice(start, start + pageSize)
  }, [filtered, currentPage])

  const handleSaveUser = () => {
    const { firstName, lastName, company, role, country } = newUser
    if (!firstName || !lastName || !company || !role || !country) {
      toast({ title: 'All fields are required', status: 'warning', duration: 2000, isClosable: true })
      return
    }
    setSaving(true)
    setTimeout(() => {
      const localRecord = {
        id: `local-${Date.now()}`,
        firstName, lastName,
        company: { name: company },
        role,
        address: { country }
      }
      setLocalUsers(prev => [localRecord, ...prev])
      setNewUser({ firstName: '', lastName: '', company: '', role: '', country: '' })
      setIsOpen(false)
      setSaving(false)
      toast({ title: 'User added', status: 'success', duration: 2000 })
    }, 500)
  }

  const handleDelete = (id) => {
    setDeleting(id)
    setTimeout(() => {
      if (id.toString().startsWith('local-')) setLocalUsers(prev => prev.filter(u => u.id !== id))
      else setApiUsers(prev => prev.filter(u => u.id !== id))
      setDeleting(null)
      toast({ title: 'User deleted', status: 'info', duration: 2000 })
    }, 300)
  }

  

  return (
    <Box bg="gray.50" minH="100vh" w="full" py={10} px={6}>
      <Container maxW="7xl">
        <VStack spacing={8} align="stretch">
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
            {[{ label: 'Total Users', value: combinedUsers.length },
              { label: 'Local Users', value: localUsers.length },
              { label: 'API Users', value: apiUsers.length }].map((stat, i) => (
              <Box
                key={i}
                bg="white"
                p={6}
                rounded="2xl"
                shadow="xl"
                transition="all 0.3s"
                _hover={{ transform: 'translateY(-5px)', shadow: '2xl' }}
              >
                <Stat>
                  <StatLabel>{stat.label}</StatLabel>
                  <StatNumber>{stat.value}</StatNumber>
                </Stat>
              </Box>
            ))}
          </SimpleGrid>

  <Box bg="gray.50" minH="100vh" w="full" py={10} px={{ base: 2, md: 6 }}>
  <VStack spacing={8} align="stretch" w="full">
    <Box
      bg="white"
      rounded="2xl"
      shadow="sm"
      overflow="hidden"
      transition="all 0.3s"
      _hover={{ shadow: 'md' }}
      w="full"
    >
      <Flex
        wrap="wrap"
        gap={3}
        px={{ base: 4, md: 6 }}
        py={4}
        borderBottom="1px solid"
        borderColor="gray.200"
      >
        <Input
          placeholder="Search by name, company, role or country"
          value={q}
          onChange={e => { setQ(e.target.value); setCurrentPage(1) }}
          bg="gray.50"
          rounded="lg"
          focusBorderColor="purple.500"
          flex="1 1 200px"
        />
        <Button
          leftIcon={<AddIcon />}
          onClick={() => setIsOpen(true)}
          colorScheme="purple"
          rounded="lg"
          flex={{ base: '1 1 100%', md: '0 0 auto' }}
        >
          Add
        </Button>
        <IconButton
          aria-label="refresh"
          icon={<RepeatIcon />}
          onClick={fetchUsers}
          isLoading={loading}
          title="Refresh"
          colorScheme="purple"
          rounded="lg"
          flex={{ base: '1 1 100%', md: '0 0 auto' }}
        />
      </Flex>

      <Box px={{ base: 2, md: 6 }} py={6}>
        <Box
          w="full"
          overflowX={{ base: 'scroll', md: 'auto' }} 
        >
          <Table variant="simple" size="sm" w={{ base: "max-content", md: "full" }}>
            <Thead bg="gray.50">
              <Tr>
                <Th>First Name</Th>
                <Th>Last Name</Th>
                <Th>Company</Th>
                <Th>Role</Th>
                <Th>Country</Th>
                <Th>Actions</Th>
              </Tr>
            </Thead>
            <Tbody>
              {paginatedUsers.map(user => (
                <Tr key={user.id} transition="all 0.2s" _hover={{ bg: 'gray.50', transform: 'scale(1.01)' }}>
                  <Td>{user.firstName}</Td>
                  <Td>{user.lastName}</Td>
                  <Td>{user.company?.name || user.company}</Td>
                  <Td>{user.role}</Td>
                  <Td>{user.address?.country || user.country}</Td>
                  <Td>
                    <IconButton
                      aria-label="Delete"
                      icon={<DeleteIcon />}
                      colorScheme="red"
                      size="sm"
                      onClick={() => handleDelete(user.id)}
                      isLoading={deleting === user.id}
                    />
                  </Td>
                </Tr>
              ))}
              {paginatedUsers.length === 0 && (
                <Tr>
                  <Td colSpan={6} textAlign="center" color="gray.500">
                    No users found.
                  </Td>
                </Tr>
              )}
            </Tbody>
          </Table>
        </Box>

        <Box mt={4} display="flex" justifyContent="center">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </Box>
      </Box>
    </Box>
  </VStack>
</Box>




        </VStack>
      </Container>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} isCentered>
        <ModalOverlay />
        <ModalContent rounded="2xl" shadow="xl">
          <ModalHeader>Add New User</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              {['firstName', 'lastName', 'company', 'role', 'country'].map(field => (
                <FormControl key={field}>
                  <FormLabel>{field.charAt(0).toUpperCase() + field.slice(1)}</FormLabel>
                  <Input
                    value={newUser[field]}
                    focusBorderColor="purple.500"
                    placeholder={`Enter ${field}`}
                    onChange={e => setNewUser({ ...newUser, [field]: e.target.value })}
                  />
                </FormControl>
              ))}
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button onClick={() => setIsOpen(false)} mr={3}>Cancel</Button>
            <Button colorScheme="purple" onClick={handleSaveUser} isLoading={saving} loadingText="Saving...">
              Save
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  )
}
