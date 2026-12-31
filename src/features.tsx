
import { Box, SimpleGrid, Heading, Text } from "@chakra-ui/react"

const features = [
  {
    title: "Expert-Led Courses",
    description: "Learn from carefully designed courses teaching practical topics"
  },
  {
    title: "Personalized Courses",
    description: "Learn at your own pace"
  },
  {
    title: "Structured Learning",
    description: "Learn through organised tutorial paths"
  }
]

function Features() {
  return (
    <Box
      id="features"
      padding={{ base: "8", md: "16" }}
      bg={{ base: "white", _dark: "gray.950" }}
    >
      <Heading
        textAlign="center"
        mb="10"
        color={{ base: "gray.900", _dark: "white" }}
      >
        Why Learn-Q?
      </Heading>

      <SimpleGrid columns={{ base: 1, md: 3 }} gap="6">
        {features.map((feature) => (
          <Box
            key={feature.title}
            padding="6"
            bg={{ base: "blue.50", _dark: "gray.800" }}
            textAlign="center"
            boxShadow="sm"
            borderRadius="xl"
            borderWidth="1px"
            borderColor={{ base: "blue.100", _dark: "gray.700" }}
          >
            <Heading
              size="md"
              mb="3"
              color={{ base: "blue.800", _dark: "blue.200" }}
            >
              {feature.title}
            </Heading>

            <Text color={{ base: "gray.600", _dark: "gray.300" }}>
              {feature.description}
            </Text>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  )
}

export default Features
