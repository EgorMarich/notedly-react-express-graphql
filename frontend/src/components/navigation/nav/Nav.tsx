import s from './Nav.module.scss'

export const Nav = ({children}: any) => {
    return (
        <nav className={s.nav}>
            {children}
        </nav>
    )
}