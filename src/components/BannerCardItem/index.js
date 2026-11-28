import './index.css'

const ReusableBanners = props => {
  const {id, headerText, description, className} = props

  return (
    <li className={`bgcontainer ${className}`}>
      <h1>{headerText}</h1>
      <p>{description}</p>
      <button>show more</button>
    </li>
  )
}
export default ReusableBanners
