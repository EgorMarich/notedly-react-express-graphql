import s from './Wrapper.module.scss'

export const Wrapper = ({children}: any) => {
    return (
        <div className={s.wrapper}>
            {children}
        </div>
    )
}