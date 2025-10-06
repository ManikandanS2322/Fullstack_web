import React from 'react'
import { Box, Heading, HStack, Spacer, Avatar, Text } from '@chakra-ui/react'
import UserManager from './components/UserManager'

export default function App() {
  return (
    <Box bg="gray.50" minH="100vh" w="full">
      <Box
        bg="white"
        px={{ base: 4, md: 8 }}
        py={6}
        shadow="md"
        borderBottomRadius="3xl"  
        borderBottom="1px solid"
        borderColor="gray.200"
        position="sticky"
        top={0}
        zIndex={100}
      >
        <HStack w="full">
          <Heading size="md" color="gray.700">
            User Directory
          </Heading>
          <Spacer />
          <HStack spacing={3}>
            <Text color="gray.600" fontWeight="medium">
              Guest
            </Text>
            <Avatar name="Guest User" size="sm" />
          </HStack>
        </HStack>
      </Box>

      <Box py={8} px={{ base: 4, md: 8 }}>
        <UserManager />
      </Box>
    </Box>
  )
}
