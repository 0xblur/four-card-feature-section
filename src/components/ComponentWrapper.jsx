export default function ComponentWrapper({ children }) {
  return (
    <div className="grid place-items-center component-wrapper h-auto w-full">
      {children}
    </div>
  )
}
