import { useState, useEffect } from 'react';
import Service from '../utils/http';
import { Table, Button, Modal, TextInput } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';

export const URLHistory = () => {

     const [data, setData] = useState([]);
     const [updatedData, setUpdatedData] = useState({});
     const service = new Service();
     const [opened, {open, close}] = useDisclosure(false);
     const [shortCode, setShortCode] = useState({});
     const [rows, setRows] = useState([]);

     

     const fetchHistory = async() => {
          try {
               const response = await service.get("user/my/urls");
               console.log(response);

               setData(response.shortURLs);
               console.log(response.shortURLs)
          } catch (error) {
               console.error(error.message);
          }
     }
     
     useEffect ( () => {
          fetchHistory();
     }, []);

     const handleUpdate = (element) => {
          setShortCode(element.shortCode);
          setUpdatedData({
               originalUrl: element.originalUrl,
               title: element.title,
          });
          open();
     }
     
     const updateRecord = async (shortCode, updatedData) => {
          try {
               const response = await service.patch(`s/${shortCode}`, updatedData);
               console.log(response);
          } catch (error) {
               console.error(error.message);
          }
     }

     const handleModalSubmit = async () => {
          await updateRecord(shortCode, updatedData);
          close();
          await fetchHistory(); 
     }

     const handleDelete = async (element) => {
          //setShortCode(shortCode);
          try {
               const response = await service.delete(`shorten/${element.shortCode}`, data);
               console.log(response)
               await fetchHistory();
          } catch (error) {
               console.error(error.message);
          }
     }

     useEffect( () => {
          if (data && data.length >0) {
               setRows(data.map((element) => (
                    <Table.Tr key={element._id}>
                         <Table.Td>{element.originalUrl}</Table.Td>
                         <Table.Td>{element.shortCode}</Table.Td>
                         <Table.Td>{element.clickCount}</Table.Td>
                         <Table.Td>{element.createdAt}</Table.Td>
                         <Table.Td>{element.expiresAt}</Table.Td>
                         <Table.Td> 
                              <Button variant="subtle" color="orange" onClick={() => handleUpdate(element) }>Edit</Button>
                              <Button variant="subtle" color="orange" onClick={() => handleDelete(element) }>Delete</Button>
                         </Table.Td>
                    </Table.Tr>
               )));
          }    
     }, [data])

     return (
          <> 
               <Table>
                    <Table.Thead>
                    <Table.Tr>
                         <Table.Th>Original URL</Table.Th>
                         <Table.Th>Short Link</Table.Th>
                         <Table.Th>Clicks</Table.Th>
                         <Table.Th>Created</Table.Th>
                         <Table.Th>Expires</Table.Th>
                         <Table.Th>Actions</Table.Th>
                    </Table.Tr>
                    </Table.Thead>
                    <Table.Tbody>{rows}</Table.Tbody>
               </Table>
               <Modal opened={opened} onClose={close} title="Edit Url:">
                    <TextInput
                         label="Original URL"
                         defaultValue={updatedData.originalUrl}
                         description="Input description"
                         onChange = {(event) => {
                              setUpdatedData({...data, originalUrl: event.target.value});
                         }}
                    />
                    
                    <TextInput
                         label="Title"
                         defaultValue={updatedData.title}
                         description="Input description"
                         onChange = {(event) => {
                              setUpdatedData({...data, title: event.target.value});
                         }}
                    />

                    <Button variant="subtle" color="pink" onClick={ () => {
                         handleModalSubmit();
                    }}>Save</Button>
               </Modal>
          </>
     );
}