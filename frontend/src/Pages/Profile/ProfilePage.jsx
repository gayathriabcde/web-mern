import Service from '../../utils/http';
import { useState, useEffect } from 'react';
import { Loader, Avatar, Text, Container, Stack } from '@mantine/core';

export const ProfilePage = () => {
     const [user, setUser] = useState(null);
     const [loading, setLoading] = useState(true);

     const service = new Service();

     const fetchUser = async () => {
          
          try {
               const res = await service.get("user/me");
               setUser(res);
               console.log(res);
          } catch (err) {
               console.log(err);
          } finally {
               setLoading(false);
          }
     }

     useEffect ( () => {
          fetchUser();
     }, []);

     return (loading) ? (<div style={{position: 'absolute', top: '48%', right: '48%'}}> <center> <Loader color="rgba(252, 129, 160, 1)" size="xl" type="bars" />; </center></div>) : (
          (!user) ? (<div> User Not Found </div>) :
          (<div>
               <Container>
                    <Stack
                         h={300}
                         bg="var(--mantine-color-body)"
                         align="center"
                         justify="center"
                         gap="sm"
                    >
                    
                         <Avatar src={user.avatar}></Avatar>
                         <Text> {user.name} </Text>
                         <Text> {user.email} </Text>
                         <Text> {new Date(user.createdAt).toLocaleString()} </Text>               
                    </Stack>
               </Container>
          </div>)
     );
}