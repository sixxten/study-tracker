import { Button, Container, Title, Text } from '@mantine/core'
import {useNavigate, useParams } from 'react-router-dom'


export function TaskDetailPage() {
    const {id} = useParams();
    const navigate = useNavigate();


    return (
        <Container size="md" py="xl">
            <Button variant='subtle' mb="md" onClick={() => navigate('/tasks')} >
                Назад к списку
            </Button>
            <Title order={2} mb='sm'>
                Задача #{id}
            </Title>
            <Text>123</Text>
        </Container>
    );
}



