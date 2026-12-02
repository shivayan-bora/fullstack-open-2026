function App() {
  const course = {
    name: "Half Stack application development",
    parts: [
      {
        name: "Fundamentals of React",
        exercises: 10,
      },
      {
        name: "Using props to pass data",
        exercises: 7,
      },
      {
        name: "State of a component",
        exercises: 14,
      },
    ],
  };

  return (
    <div>
      <Header course={course.name} />
      <Content parts={course.parts} />
      <Total parts={course.parts} />
    </div>
  );
}

const Header = ({ course }) => {
  return <h1>{course}</h1>;
};

const Content = ({ parts }) => {
  return (
    <>
      <Part part={parts[0].name} exerciseCount={parts[0].exercises} />
      <Part part={parts[1].name} exerciseCount={parts[1].exercises} />
      <Part part={parts[2].name} exerciseCount={parts[2].exercises} />
    </>
  );
};

const Part = ({ part, exerciseCount }) => {
  return (
    <p>
      {part} {exerciseCount}
    </p>
  );
};

const Total = ({ parts }) => {
  return (
    <p>
      Number of exercises{" "}
      {parts.reduce((previous, current) => {
        return previous + current.exercises;
      }, 0)}
    </p>
  );
};

export default App;
