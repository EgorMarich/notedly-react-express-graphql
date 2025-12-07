import s from './StyledNote.module.scss'

export const StyledNote = ({children}: any) => {
    return (
        <article className={s.arcticle}>{children}</article>
    )
}