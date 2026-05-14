import { TextInput, Stack, Button, Box, Anchor } from "@mantine/core";
import { useState, useEffect } from 'react';
import Service from '../utils/http';
//import { DateInput } from "@mantine/dates";

export const URLShortener = () => {

     const [data, setData ] = useState({});
     const [shortUrl, setShortUrl] = useState("");

     const service = new Service();
     
     const createUrl = async() => {
          try { 
               console.log(data);
               const response = await service.post("s", data);
               console.log(response);

               setShortUrl(`https://url-shortener-bootcamp.onrender.com/api/s/${response.shortCode}`);
          } catch (error) {
               console.error("creating new url failed" ,error.message);
          }
     }

     useEffect(() => {
          console.log(` short url ${shortUrl}`)
     }, [shortUrl]);

     return (
          < div style={{justifyContent:'center', height:'800px', width:'100%'}}>
               {(shortUrl &&  shortUrl.length > 0 ? 
                    <Box radius="md" bg="#F8C8BF" h={50} w={500} style={{position: 'absolute', top: '48%', left:'30%', color:'#5C180A', textAlign:'center'}} > 
                         {/* {shortUrl} */}
                         <Anchor href={shortUrl} target="_blank" c="#5C180A">
                              {shortUrl}
                         </Anchor>
                    </Box> : 
                    <Stack
                         h={500}
                         w={1200}
                         bg="var(--mantine-color-body)"
                         align="center"
                         justify="center"
                         gap="lg"
                    >    

                         <TextInput
                              variant="filled"
                              label="Original URL"
                              withAsterisk
                              onChange = { (event) => {
                                   setData({...data, originalUrl:event.target.value});
                              }}
                              placeholder="Enter original URL here"
                         />

                         <TextInput
                              variant="filled"
                              label="Customize your link (Optional) "
                              onChange = { (event) => {
                                   setData({...data, customUrl:event.target.value});
                              }}
                              placeholder="Customize your link"
                         />

                         <TextInput
                              variant="filled"
                              label="Title (Optional)"
                              onChange = { (event) => {
                                   setData({...data, title:event.target.value});
                              }}
                              placeholder="Title of URL"
                         />

                         {/* <DateInput
                              //value={data}
                              onChange={(event) => {
                                   setData({...data, expiresAt:event.target.value})
                              }}
                              label="Date input"
                              placeholder="Date input"
                         /> */}


                         <Button variant="subtle" color="pink" size="lg" onClick={createUrl}>Generate a shortened url here</Button>
                    </Stack>
               )}
          </div>
     )
}