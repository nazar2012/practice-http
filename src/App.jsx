import './App.css'
import { Component } from 'react'

class App extends Component {
  state = {
    images: [],
    isLoading: false
  }
  componentDidMount() {
    this.setState({isLoading: true})
    setTimeout(() => {
      fetch("https://pixabay.com/api/?key=54040917-f9e6420d7887ca7f24aa85fec&q=yellow+flowers&image_type=photo")
        .then((resolve) => resolve.json()).then(res => this.setState({ images: res.hits })).finally(() => this.setState({isLoading: false}))
    }, 5000)
  }
  render() {
    return (
      <>
      {this.state.isLoading && <h1>Завантажуемо...</h1>}
        {this.state.images.length > 0 && (
          <ul>{this.state.images.map((images) => {
            return (
              <li key={images.id}>
                <img src={images.largeImageURL} alt={images.tags} />
              </li>
            )
          })}</ul>
        )}
      </>
    )
  }
}

export default App
