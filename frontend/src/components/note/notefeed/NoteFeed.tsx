import styles from './NoteFeed.module.scss'
import { Note } from './note/Note'
import { Link } from 'react-router'
import { NoteWrapper } from './noteWrapper/NoteWrapper'

export const NoteFeed = ({notes}: any) => {
    return (
        <div>
            { notes.map((note: any) => (
                <NoteWrapper key={note.id}>
                    <Note note={note} />
                    <Link to={`note/${note.id}`}>Линка</Link>
                </NoteWrapper>
            ))}
        </div>
    )
}