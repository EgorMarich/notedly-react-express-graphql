import s from './UserAction.module.scss'

export const UserActions = ({children}: any) => {
    return (
        <div className={s.userAction}>{children}</div>
    )
}