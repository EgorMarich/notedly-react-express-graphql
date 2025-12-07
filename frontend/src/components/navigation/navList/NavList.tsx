import s from './NavList.module.scss'

export const NavList = ({children}: any) => {
    return (
        <ul className={s.navList}>
            {children}
        </ul>
    )
}