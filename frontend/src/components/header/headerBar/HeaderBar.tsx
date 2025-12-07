import s from './HeaderBar.module.scss'

export const HeaderBar = ({children}: any) => {
    return (
        <header className={s.headderBar}>
            {children}
        </header>
    )
}