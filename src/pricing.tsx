
import {
  Box,
  Heading,
  Text,
  SimpleGrid,
  Button,
  List,
  Flex
} from "@chakra-ui/react"

const Pricingplans = [
  {
    plan: "Free",
    price: "₹0",
    period: "/ forever",
    features: [
      "Access to basic courses",
      "Track learning progress",
      "Community access"
    ]
  },
  {
    plan: "Premium",
    price: "₹999",
    period: "/ month",
    features: [
      "Access to basic courses",
      "Track learning progress",
      "Community access",
      "Live mentorship",
      "One-on-one interaction",
      "Regular tests"
    ],
    popular: true
  }
]

function Pricing() {
  return (
    <Box
      id="pricing"
      padding={{ base: "8", md: "16" }}
      bg={{ base: "gray.50", _dark: "gray.950" }}
    >
      <Heading
        textAlign="center"
        mb="3"
        color={{ base: "blue.900", _dark: "blue.200" }}
      >
        Subscription Plans
      </Heading>

      <Text
        textAlign="center"
        color={{ base: "gray.600", _dark: "gray.300" }}
        mb="10"
      >
        Choose the plan that works best for your learning journey.
      </Text>

      <SimpleGrid
        columns={{ base: 1, md: 2 }}
        gap="8"
        maxW="850px"
        mx="auto"
      >
        {Pricingplans.map((Pricingplan) => (
          <Box
            key={Pricingplan.plan}
            padding="8"
            bg={
              Pricingplan.popular
                ? { base: "blue.50", _dark: "blue.950" }
                : { base: "white", _dark: "gray.800" }
            }
            borderRadius="2xl"
            borderWidth="1px"
            borderColor={
              Pricingplan.popular
                ? { base: "blue.400", _dark: "blue.700" }
                : { base: "gray.200", _dark: "gray.700" }
            }
            boxShadow="md"
            position="relative"
          >
            {Pricingplan.popular && (
              <Text
                color={{ base: "blue.700", _dark: "blue.300" }}
                fontWeight="bold"
                fontSize="sm"
                mb="3"
              >
                MOST POPULAR
              </Text>
            )}

            <Heading
              size="lg"
              color={{ base: "blue.900", _dark: "blue.200" }}
              mb="4"
            >
              {Pricingplan.plan}
            </Heading>

            <Flex align="baseline" gap="1" mb="6">
              <Heading
                size="2xl"
                color={{ base: "blue.700", _dark: "blue.300" }}
              >
                {Pricingplan.price}
              </Heading>

              <Text
                color={{ base: "gray.500", _dark: "gray.400" }}
                fontSize="sm"
              >
                {Pricingplan.period}
              </Text>
            </Flex>

            <Box
              borderTopWidth="1px"
              borderColor={{ base: "gray.200", _dark: "gray.600" }}
              mb="5"
            />

            <List.Root gap="4" mb="8" listStyle="none">
              {Pricingplan.features.map((feature) => (
                <List.Item key={feature}>
                  <Flex align="center" gap="3">
                    <List.Indicator color="green.500">
                      ✓
                    </List.Indicator>

                    <Text
                      color={{ base: "gray.700", _dark: "gray.200" }}
                    >
                      {feature}
                    </Text>
                  </Flex>
                </List.Item>
              ))}
            </List.Root>

            <Button
              width="full"
              colorPalette="blue"
              variant={Pricingplan.popular ? "solid" : "outline"}
              size="lg"
            >
              {Pricingplan.popular ? "Get Premium" : "Get Started"}
            </Button>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  )
}

export default Pricing
