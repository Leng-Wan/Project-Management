export default function ProjectDetails({project})
{
    return(
        <section>
            <h2>Project Details</h2>
            <p><strong>Project Name:</strong> {project.name}</p>
            <p><strong>Project Description:</strong> {project.description}</p>
            <p><strong>Due Date:</strong> {project.dueDate}</p>
        </section>
    )
}