export default function Article({ article }) {
  return (
    <div>
      <p className="my-5">
        <strong className="block font-medium mb-1">Title:</strong>
        {article.title?.toString()}
      </p>
      <p className="my-5">
        <strong className="block font-medium mb-1">Content:</strong>
        {article.content?.toString()}
      </p>
      <p className="my-5">
        <strong className="block font-medium mb-1">Sandbox:</strong>
        {article.sandbox?.toString()}
      </p>
      <p className="my-5">
        <strong className="block font-medium mb-1">User:</strong>
        {article.user_id?.toString()}
      </p>
    </div>
  )
}
