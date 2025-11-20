// Write your code here
import {Component} from 'react'

import {formatDistanceToNow} from 'date-fns'

import './index.css'

class CommentItem extends Component {
  state = {isLiked: false}

  toggleWithLike = () => {
    this.setState(prevState => ({
      isLiked: !prevState.isLiked,
    }))
  }

  deleteCmnt = () => {
    const {id, deleteComment} = this.props
    deleteComment(id)
  }

  render() {
    const {isLiked} = this.state
    const {name, comment, bgColor} = this.props
    return (
      <li>
        <div className="container7">
          <div className="container8">
            <div className={`container9 ${bgColor}`}>
              <h1 className="initial">{name[0]}</h1>
            </div>
            <h1 className="name">{name}</h1>
            <p>{formatDistanceToNow(new Date())}</p>
          </div>
          <div className="container10">
            <p>{comment}</p>
          </div>
          <div className="container11">
            <div className="container12">
              <img
                src={`${
                  isLiked
                    ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
                    : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'
                }`}
                alt="like"
                className="like-class"
                onClick={this.toggleWithLike}
              />
              <button
                type="button"
                className={`like-para no-bg ${isLiked ? 'liked-color' : ''}`}
                onClick={this.toggleWithLike}
              >
                Like
              </button>
            </div>
            <button
              type="button"
              data-testid="delete"
              className="no-bg"
              onClick={this.deleteCmnt}
            >
              <img
                src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png"
                alt="delete"
                className="like-class"
              />
            </button>
          </div>
        </div>
      </li>
    )
  }
}
export default CommentItem
