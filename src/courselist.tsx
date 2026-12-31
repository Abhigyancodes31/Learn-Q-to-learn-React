
import { SimpleGrid, Text } from "@chakra-ui/react"
import CourseCard from "./coursecard"

type Course = {
  id: number
  name: string
  duration: number
}

type CourseListProps = {
  courses: Course[]
  search: string
}

function CourseList(props: CourseListProps) {
  const filteredCourses = props.courses.filter((course) =>
    course.name.toLowerCase().includes(props.search.toLowerCase().trim())
  )

  if (filteredCourses.length === 0) {
    return (
      <Text
        textAlign="center"
        color={{ base: "gray.500", _dark: "gray.400" }}
        p="8"
      >
        No courses found.
      </Text>
    )
  }

  return (
    <SimpleGrid
      columns={{ base: 1, md: 2, lg: 3 }}
      gap="6"
      padding="4"
    >
      {filteredCourses.map((course) => (
        <CourseCard
          key={course.id}
          name={course.name}
          duration={course.duration}
          enrolled={true}
        />
      ))}
    </SimpleGrid>
  )
}

export default CourseList
