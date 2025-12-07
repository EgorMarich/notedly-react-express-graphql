import s from './Form.module.scss'

export const Form = ({children}: any) => {
    return (
        <form>
            {children}
        </form>
    )
}