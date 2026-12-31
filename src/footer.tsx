

import { Box, Heading, Text } from "@chakra-ui/react"

function Footer() {
  return (
    <Box
      padding={{ base: "8", md: "10" }}
      bg={{ base: "blue.50", _dark: "gray.900" }}
      textAlign="center"
      borderTopWidth="1px"
      borderColor={{ base: "blue.100", _dark: "gray.700" }}
    >
      <Heading
        size="xl"
        color={{ base: "blue.700", _dark: "blue.200" }}
        mb="2"
      >
        Learn-Q
      </Heading>

      <Text
        color={{ base: "gray.600", _dark: "gray.300" }}
        fontSize="md"
        mb="5"
      >
        Learn Quick. Learn Smart.
      </Text>

      <Text
        color={{ base: "gray.500", _dark: "gray.400" }}
        fontSize="sm"
      >
        © 2026 Learn-Q. All rights reserved.
      </Text>
    </Box>
  )
}

export default Footer

