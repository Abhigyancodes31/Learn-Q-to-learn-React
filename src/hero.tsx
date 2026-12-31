
import { Flex, Box, Heading, Text, Button } from "@chakra-ui/react"

function Hero() {
  return (
    <Flex
      id="home"
      direction={{ base: "column", md: "row" }}
      align="center"
      justify="space-between"
      gap="12"
      padding={{ base: "8", md: "16" }}
      minH="500px"
      bg={{ base: "white", _dark: "gray.950" }}
    >
      <Box flex="1">
        <Heading
          size="2xl"
          mb="6"
          color={{ base: "blue.900", _dark: "blue.200" }}
        >
          Learn Smarter. Grow Faster.
        </Heading>

        <Text
          fontSize="lg"
          color={{ base: "gray.600", _dark: "gray.300" }}
          mb="8"
        >
          Discover courses, build skills and take your
          learning journey to the next level with Learn-Q.
        </Text>

        <Flex gap="4" wrap="wrap">
          <Button
            colorPalette="blue"
            onClick={() =>
              document.getElementById("courses")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Explore Courses
          </Button>

          <Button variant="outline" colorPalette="blue">
            Get Started
          </Button>
        </Flex>
      </Box>

      <Flex
        flex="1"
        bg={{ base: "blue.100", _dark: "blue.950" }}
        borderRadius="2xl"
        minH="300px"
        align="center"
        justify="center"
        padding="8"
      >
        <Heading
          size="xl"
          color={{ base: "blue.800", _dark: "blue.200" }}
          textAlign="center"
        >
          Your Learning Journey Starts Here.
        </Heading>
      </Flex>
    </Flex>
  )
}

export default Hero
