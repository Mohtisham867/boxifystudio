import MegaMenu from '../MegaMenu'

export default function MegaMenuExample() {
  return (
    <div className="relative min-h-screen">
      <MegaMenu onClose={() => console.log('Close mega menu')} />
    </div>
  )
}
