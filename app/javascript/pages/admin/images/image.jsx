export default function Image({ image }) {
  return (
    <div>
      <p className="my-5">
        <strong className="block font-medium mb-1">Name:</strong>
        {image.name?.toString()}
      </p>
      <p className="my-5">
        <strong className="block font-medium mb-1">Alt text:</strong>
        {image.alt_text?.toString()}
      </p>
      <p className="my-5">
        <strong className="block font-medium mb-1">Folder:</strong>
        {image.folder_id?.toString()}
      </p>
      <p className="my-5">
        <strong className="block font-medium mb-1">File size:</strong>
        {image.file_size?.toString()}
      </p>
      <p className="my-5">
        <strong className="block font-medium mb-1">Width:</strong>
        {image.width?.toString()}
      </p>
      <p className="my-5">
        <strong className="block font-medium mb-1">Height:</strong>
        {image.height?.toString()}
      </p>
      <p className="my-5">
        <strong className="block font-medium mb-1">Content type:</strong>
        {image.content_type?.toString()}
      </p>
    </div>
  )
}
