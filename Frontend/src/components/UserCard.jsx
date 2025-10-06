import React from 'react'
import { Box, HStack, VStack, Text, Spacer, Button, Tag } from '@chakra-ui/react'

export default function UserCard({ user, onDelete }) {
  const name = `${user.firstName || ''} ${user.lastName || ''}`.trim()
  const company = (user.company && user.company.name) ? user.company.name : '—'
  const role = user.role || (user.company && user.company.title) || 'N/A'
  const country = (user.address && user.address.country) ? user.address.country : '—'

  return (
    <Box bg="white" p={4} rounded="md" shadow="sm" mb={3}>
      <HStack align="start">
        <VStack align="start" spacing={0}>
          <Text fontWeight="bold">{name}</Text>
          <Text fontSize="sm" color="gray.600">{company}</Text>
          <HStack>
            <Tag size="sm">{role}</Tag>
            <Tag size="sm">{country}</Tag>
          </HStack>
        </VStack>
        <Spacer />
        <Button size="sm" colorScheme="red" onClick={onDelete}>Delete</Button>
      </HStack>
    </Box>
  )
}