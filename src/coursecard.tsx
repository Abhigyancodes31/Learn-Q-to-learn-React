
import { Box, Text, Heading, Badge, Flex } from "@chakra-ui/react"

type CourseCardProps = {
  name: string
  duration: number
  enrolled: boolean
}

function CourseCard(props: CourseCardProps) {
  return (
    <Box
      padding="6"
      bg={{ base: "white", _dark: "gray.800" }}
      borderRadius="xl"
      boxShadow="sm"
      borderWidth="1px"
      borderColor={{ base: "blue.100", _dark: "gray.600" }}
      transition="0.2s"
      _hover={{
        boxShadow: "md",
        transform: "translateY(-4px)"
      }}
    >
      <Heading
        size="md"
        color={{ base: "blue.800", _dark: "blue.200" }}
        mb="4"
      >
        {props.name}
      </Heading>

      <Flex justify="space-between" align="center">
        <Box>
          <Text fontSize="xs" color={{ base: "gray.500", _dark: "gray.400" }}>
            Duration
          </Text>
          <Text
            fontWeight="medium"
            color={{ base: "gray.700", _dark: "gray.200" }}
          >
            {props.duration} weeks
          </Text>
        </Box>

        <Badge
          colorPalette={props.enrolled ? "green" : "orange"}
          borderRadius="full"
          px="3"
          py="1"
        >
          {props.enrolled ? "Enrolled" : "Not enrolled"}
        </Badge>
      </Flex>
    </Box>
  )
}

export default CourseCard
