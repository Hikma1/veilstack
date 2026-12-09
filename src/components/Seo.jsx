export default function Seo({ title, description }) {
  const full = title
    ? `${title} · Hikma Ibrahim`
    : 'Hikma Ibrahim · Software developer and CS student'

  return (
    <>
      <title>{full}</title>
      {description && <meta name="description" content={description} />}
    </>
  )
}