import React from 'react'
import { HStack, Box } from '@chakra-ui/react'

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  const pageNumbers = []
  for (let i = 1; i <= totalPages; i++) pageNumbers.push(i)

  return (
    <HStack justify="center" spacing={2} mt={4}>
      {pageNumbers.map(page => (
        <Box
          key={page}
          px={4}
          py={2}
          borderRadius="md"
          border="1px solid"
          borderColor={currentPage === page ? 'purple.500' : 'gray.300'}
          bg={currentPage === page ? 'purple.500' : 'white'}
          color={currentPage === page ? 'white' : 'black'}
          cursor="pointer"
          fontWeight={currentPage === page ? 'bold' : 'normal'}
          _hover={{ bg: currentPage === page ? 'purple.600' : 'gray.100', transform: 'scale(1.05)' }}
          transition="all 0.2s"
          onClick={() => onPageChange(page)}
        >
          {page}
        </Box>
      ))}
    </HStack>
  )
}
