
import { useState } from "react"
import type { FormEvent } from "react"
import { Box, Input, Button, Text, VStack } from "@chakra-ui/react"

import Features from "./features"
import FinalNavBar from "./navbar"
import Hero from "./hero"
import Pricing from "./pricing"
import Footer from "./footer"
import CourseList from "./courselist"
import SearchBar from "./searchbar"

function App() {
  const courses = [
    { id: 1, name: "Python", duration: 8 },
    { id: 2, name: "React", duration: 8 },
    { id: 3, name: "C++", duration: 10 }
  ]

  const [formData, setFormData] = useState({
    name: "",
    email: ""
  })

  const [submitted, setSubmitted] = useState(false)
  const [search, setSearch] = useState("")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!formData.name.trim() || !formData.email.trim()) {
      alert("Please fill out all fields")
      return
    }

    setSubmitted(true)
    console.log(formData)
  }

  return (
    <Box bg={{ base: "white", _dark: "gray.950" }} minH="100vh">
      <h1 id="home"></h1>

      <FinalNavBar />

      <Hero />

      <form id="sign-up" onSubmit={handleSubmit}>
        <Box
          maxW="450px"
          mx="auto"
          my="10"
          padding="8"
          bg={{ base: "blue.50", _dark: "gray.800" }}
          borderRadius="xl"
          boxShadow="md"
          borderWidth="1px"
          borderColor={{ base: "blue.100", _dark: "gray.700" }}
        >
          <Text
            fontSize="2xl"
            fontWeight="bold"
            mb="6"
            color={{ base: "blue.900", _dark: "blue.200" }}
            textAlign="center"
          >
            Join Learn-Q Today!
          </Text>

          <VStack gap="4">
            <Input
              type="text"
              value={formData.name}
              placeholder="Name"
              bg={{ base: "white", _dark: "gray.700" }}
              color={{ base: "gray.800", _dark: "white" }}
              onChange={(event) => {
                setFormData({ ...formData, name: event.target.value })
                setSubmitted(false)
              }}
            />

            <Input
              type="email"
              value={formData.email}
              placeholder="E-mail"
              bg={{ base: "white", _dark: "gray.700" }}
              color={{ base: "gray.800", _dark: "white" }}
              onChange={(event) => {
                setFormData({ ...formData, email: event.target.value })
                setSubmitted(false)
              }}
            />

            <Button
              type="submit"
              colorPalette="blue"
              width="full"
            >
              Register
            </Button>
          </VStack>

          {submitted && (
            <Text
              color={{ base: "green.600", _dark: "green.300" }}
              textAlign="center"
              mt="4"
            >
              Registration successful!
            </Text>
          )}
        </Box>
      </form>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <Text
        id="courses"
        fontSize="2xl"
        fontWeight="bold"
        textAlign="center"
        color={{ base: "gray.900", _dark: "white" }}
        mt="6"
      >
        Our Courses
      </Text>

      <CourseList
        courses={courses}
        search={search}
      />

      <Features />

      <Pricing />

      <Footer />
    </Box>
  )
}

export default App
