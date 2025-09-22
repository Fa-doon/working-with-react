const students = [
  { id: 1, name: "Alice", grade: "A" },
  { id: 2, name: "Bob", grade: "B" },
  { id: 3, name: "Charlie", grade: "A" },
  { id: 4, name: "David", grade: "C" }
];

export default function StudentGroups() {
    const grouped = students.reduce((acc, student) => {
        let group = acc.find((g) => g.grade === student.grade);

        if (!group) {
            group = { grade: student.grade, students: [] };
            acc.push(group);
        }

        group.students.push(student);
        return acc;
    }, []);

    return (
        <div>
            <h2>Students by Grade</h2>
                {grouped.map((group) => (
                <div key={group.grade}>
                    <h3>Grade {group.grade}</h3>
                    <ul>
                    {group.students.map((student) => (
                        <li key={student.id}>{student.name}</li>
                    ))}
                    </ul>
                </div>
            ))}
        </div>
    )
}
