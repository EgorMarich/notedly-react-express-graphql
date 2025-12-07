import { useEffect, useState } from 'react'
import { Form } from '../components/ui/Form/Form'
import { Button } from '../components/ui/button/Button'
import { Wrapper } from '../components/wrapper/Wrapper'

export const SignUp = (props: any) => {

    const [values, setValues] = useState({})

    const onChanges = (event: any) => {
        setValues({
            ...values,
            [event.target.name]: event.target.value
        })
    }

    useEffect(() => {
        document.title='Sign Up - notedly'
    })
    return (
        <Wrapper>
            <h2>Sign Up</h2>
            <Form>
                <label htmlFor='username'>Username</label>
                <input
                    required
                    type='text'
                    id='username'
                    name='username'
                    placeholder='username'
                />
                <label htmlFor="email">Email:</label>
                <input
                    required
                    type='email'
                    id='email'
                    name='email'
                    placeholder='Email'
                />
                <label htmlFor="email">Password:</label>
                <input
                    required
                    type='password'
                    id='password'
                    name='password'
                    placeholder='Password'
                />
                <Button>Submit</Button>
            </Form>
        </Wrapper>
    )
}