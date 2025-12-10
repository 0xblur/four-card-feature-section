import Icon from "./Icon"
export default function ComponentWrapper({ children }) {
  return (
    <div className="grid place-items-center component-wrapper h-full w-full">
      {children}
    </div>
  )
}
