import s from './NoteWrapper.module.scss'

export const NoteWrapper = ({children}: any) => {
    return (
        <div className={s.noteWrapper}>{children}</div>
    )
}