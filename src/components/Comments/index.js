import {Component} from 'react'

import {v4 as uuidv4} from 'uuid'

import CommentItem from '../CommentItem'

import './index.css'

const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]

// Write your code here
const initialCommentsList = []

class Comments extends Component {
  state = {inp: '', txt: '', commentsList: initialCommentsList, count: 0}

  takeInput = event => {
    this.setState({inp: event.target.value})
  }

  takeComment = event => {
    this.setState({txt: event.target.value})
  }

  addComment = event => {
    event.preventDefault()
    const {inp, txt} = this.state
    const rand = Math.floor(Math.random() * 7)
    const newComment = {
      id: uuidv4(),
      name: inp,
      comment: txt,
      bgColor: initialContainerBackgroundClassNames[rand],
    }
    this.setState(prevState => ({
      commentsList: [...prevState.commentsList, newComment],
      count: prevState.count + 1,
      inp: '',
      txt: '',
    }))
  }

  deleteComment = deleteId => {
    this.setState(prevState => ({
      commentsList: prevState.commentsList.filter(
        eachItem => eachItem.id !== deleteId,
      ),
      count: prevState.count - 1,
    }))
  }

  render() {
    const {commentsList, inp, txt, count} = this.state
    return (
      <div className="container1">
        <form className="container2" onSubmit={this.addComment}>
          <h1>Comments</h1>
          <div className="container3">
            <div className="container4">
              <p>Say something about 4.0 Technologies</p>
              <input
                type="text"
                placeholder="Your Name"
                onChange={this.takeInput}
                value={inp}
              />
              <textarea
                type="text"
                rows="8"
                cols="30"
                placeholder="Your Comment"
                onChange={this.takeComment}
                value={txt}
              />
              <button className="add-Comment" type="submit">
                Add Comment
              </button>
            </div>
            <img
              src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
              alt="comments"
              className="comment-img"
            />
          </div>
          <hr />
        </form>
        <div className="container5">
          <div className="container6">{count}</div>
          <p>Comments</p>
        </div>
        <ul>
          {commentsList.map(eachItem => (
            <CommentItem
              key={eachItem.id}
              id={eachItem.id}
              name={eachItem.name}
              comment={eachItem.comment}
              deleteComment={this.deleteComment}
              bgColor={eachItem.bgColor}
            />
          ))}
        </ul>
      </div>
    )
  }
}
export default Comments
