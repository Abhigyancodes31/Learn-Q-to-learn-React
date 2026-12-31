
import { Box, Input, Button, Flex } from "@chakra-ui/react"

type SearchBarProps = {
  search: string
  setSearch: (value: string) => void
}

function SearchBar(props: SearchBarProps) {
  return (
    <Box maxW="600px" mx="auto" padding="4">
      <Flex
        gap="3"
        align="center"
        bg={{ base: "white", _dark: "gray.800" }}
        padding="2"
        borderRadius="xl"
        boxShadow="md"
        borderWidth="1px"
        borderColor={{ base: "blue.100", _dark: "gray.600" }}
      >
        <Input
          value={props.search}
          placeholder="🔍 Search a course..."
          onChange={(event) => props.setSearch(event.target.value)}
          border="none"
          color={{ base: "gray.800", _dark: "white" }}
          _placeholder={{
            color: { base: "gray.500", _dark: "gray.400" }
          }}
          _focusVisible={{
            boxShadow: "none"
          }}
          size="lg"
        />

        <Button
          colorPalette="blue"
          variant="outline"
          onClick={() => props.setSearch("")}
        >
          Clear
        </Button>
      </Flex>
    </Box>
  )
}

export default SearchBar
