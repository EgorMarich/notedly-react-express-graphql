import s from './LogoText.module.scss'

export const LogoText = ({children}: any) => {
    return (
        <p className={s.logotext}>{children}</p>
    )
}