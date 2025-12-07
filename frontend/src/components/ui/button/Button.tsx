import s from './Button.module.scss'

export const Button = ({children, type}: any) => {
    return <button className={s.button} type={type}>{children}</button>
}