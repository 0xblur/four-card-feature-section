export default function Icon({ sprite, alt, id }) {
  return (
    <svg alt={alt} width="64" height="64">
      <use href={`${sprite}#icon-${id}`} />
    </svg >
  )
}
