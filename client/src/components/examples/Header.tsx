import Header from '../Header'

export default function HeaderExample() {
  return <Header onGetQuoteClick={() => console.log('Get quote clicked')} />
}
