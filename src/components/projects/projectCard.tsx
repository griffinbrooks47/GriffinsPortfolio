
import { Card, Image, Text, Group, Badge, Button, ActionIcon } from '@mantine/core';

interface ProjectProps {
    title:string,
    website?:string,
    url?:string,
    desc:string, 
    skills:string[],
    repo:string,
    image?:string
}

export const ProjectCard = (props:ProjectProps) => {

    const { title, website, url, desc, skills, repo, image } = props;

    return (
        <Card>
            <Card.Section>
                
            </Card.Section>
        </Card>
    )    

}