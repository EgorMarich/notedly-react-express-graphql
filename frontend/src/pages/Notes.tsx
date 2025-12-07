import { useQuery, gql } from '@apollo/client';
import {Note} from '../components/note/notefeed/note/Note'

const GET_NOTE = gql`
query note($id: ID!){
    note(id: $id){
        id
        createdAt
        content
        favoriteCount
        author {
            username
            id
            avatar
        }
    }
}
`

export const NotePage = (props: any) => {
    const id = props.match.params.id;
    const {loading, error, data } = useQuery(GET_NOTE, {variables: {id}})

    if(loading) return <p>Loading...</p>
    if(error) return <p>Error...</p>
    return (
        <div>
            <Note note={data.note}/>
        </div>
    )
}