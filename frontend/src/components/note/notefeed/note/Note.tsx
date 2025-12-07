import ReactMarkdown from 'react-markdown'
import s from './Note.module.scss'
import { StyledNote } from './styledNote/StyledNote'
import { MetaData } from './metaData/MetaData'
import { MetaInfo } from './metaInfo/MetaInfo'
import {format} from 'date-fns'
import { UserActions } from './userAction/UserAction'

export const Note = ({ note }: any) => {
    return (
        <StyledNote>
            <MetaData>
                <MetaInfo>
                    <img 
                        src={note.author.avatar} 
                        alt={note.author.username}
                        height="50px" 
                        />
                </MetaInfo>
                <MetaInfo>
                    <em>by</em>{note.author.username}<br />
                    {format(note.createdAt, 'MMMM Do YYYY')}
                </MetaInfo>
                <UserActions>
                    <em>Favorites:</em>
                </UserActions>
            </MetaData>
            <ReactMarkdown children={note.content} />
        </StyledNote>
    )
}
