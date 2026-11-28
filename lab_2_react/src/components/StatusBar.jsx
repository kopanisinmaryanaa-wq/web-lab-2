function StatusBar({ text }) {
  return (
    <div className="border-b border-amber-500/20 bg-amber-500/10 px-6 py-3 text-center">
      <p className="text-sm font-medium text-amber-400">{text}</p>
    </div>
  )
}

export default StatusBar
