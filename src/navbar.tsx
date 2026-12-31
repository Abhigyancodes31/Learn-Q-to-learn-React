
import { useState } from "react"
import {
  Flex,
  Box,
  Link,
  Button,
  IconButton,
} from "@chakra-ui/react"
import { LuMenu, LuX } from "react-icons/lu"
import { ColorModeButton } from "./components/ui/color-mode"

type NavbarProps = {
  sections: string[]
}

function NavBar(props: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleSignUp = () => {
    setMenuOpen(false)
    document.getElementById("sign-up")?.scrollIntoView({
      behavior: "smooth",
    })
  }

  const renderLinks = (mobile = false) =>
    props.sections.map((section) =>
      section === "Sign up" ? (
        <Button
          key={section}
          colorPalette="blue"
          variant="solid"
          onClick={handleSignUp}
        >
          {section}
        </Button>
      ) : (
        <Link
          key={section}
          href={`#${section.toLowerCase().replace(" ", "-")}`}
          fontWeight="medium"
          onClick={() => mobile && setMenuOpen(false)}
          _hover={{
            color: "blue.600",
            textDecoration: "none",
          }}
        >
          {section}
        </Link>
      )
    )

  return (
    <Flex
      as="nav"
      direction="column"
      bg={{ base: "blue.50", _dark: "gray.900" }}
      color={{ base: "gray.800", _dark: "white" }}
      padding="4"
    >
      <Flex align="center" justify="space-between">
        <Box fontSize="2xl" fontWeight="bold">
          Learn-Q
        </Box>

        {/* Desktop navigation */}
        <Flex gap="6" align="center" display={{ base: "none", md: "flex" }}>
          {renderLinks()}
          <ColorModeButton />
        </Flex>

        {/* Mobile controls */}
        <Flex gap="2" align="center" display={{ base: "flex", md: "none" }}>
          <ColorModeButton />
          <IconButton
            aria-label="Toggle navigation menu"
            variant="ghost"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <LuX /> : <LuMenu />}
          </IconButton>
        </Flex>
      </Flex>

      {/* Mobile navigation */}
      {menuOpen && (
        <Flex
          direction="column"
          gap="4"
          paddingTop="4"
          align="flex-start"
          display={{ base: "flex", md: "none" }}
        >
          {renderLinks(true)}
        </Flex>
      )}
    </Flex>
  )
}

function FinalNavBar() {
  return (
    <NavBar
      sections={["Home", "Courses", "Pricing", "Features", "Sign up"]}
    />
  )
}

export default FinalNavBar