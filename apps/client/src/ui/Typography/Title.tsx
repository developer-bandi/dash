type Props = {
  level: 1 | 2 | 3 | 4 | 5
  position?: 'center' | 'left' | 'right'
  children: React.ReactNode
}

const Title = ({ level, children, position = 'left' }: Props) => {
  switch (level) {
    case 1:
      return (
        <h1
          className={`scroll-m-20 text-3xl font-bold tracking-tight text-balance text-${position}`}
        >
          {children}
        </h1>
      )
    case 2:
      return (
        <h2 className="scroll-m-20 pb-2 text-2xl font-bold tracking-tight first:mt-0">
          {children}
        </h2>
      )
    case 3:
      return (
        <h3 className="scroll-m-20 text-xl font-semibold tracking-tight">
          {children}
        </h3>
      )
    case 4:
      return (
        <h4 className="scroll-m-20 text-lg font-semibold tracking-tight">
          {children}
        </h4>
      )
    case 5:
      return (
        <h5 className="scroll-m-20 text-sm font-semibold tracking-tight">
          {children}
        </h5>
      )
  }
}

export default Title
