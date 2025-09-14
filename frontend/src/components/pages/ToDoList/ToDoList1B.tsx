import {
  Box,
  Divider,
  Grid,
  List,
  ListItem,
  Stack,
  TextField,
} from "@mui/material";
import TypoGraphy from "../../common/Typography";
import { useEffect, useState } from "react";
import CustomBtn from "../../common/Button";

const ToDoList1B: React.FC = () => {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [data, setData] = useState<{ name: string; email: string }[]>([]);
  const [list, setList] = useState<{ name: string; email: string }[]>([]);
  const [selectedItem, setSelectedItem] = useState<{
    name: string;
    email: string;
  } | null>({ name: "", email: "" });
  const [isEdit, setIsEdit] = useState<boolean>(false);

  const handleSubmit = () => {
    setData([...data, { name, email }]);
    setName("");
    setEmail("");
  };

  useEffect(() => {
    const newList = data.sort((a, b) => a.name.localeCompare(b.name));
    setList(newList);
  }, [data]);

  useEffect(() => {
    if (selectedItem) {
      setName(selectedItem.name);
      setEmail(selectedItem.email);
    }
  }, [selectedItem]);

  const handleEdit = (index: number) => {
    const item = list[index];
    setSelectedItem(item);
    setIsEdit(true);
  };

  const handleDelete = (index: number) => {
    const item = list[index];
    const newArr = list.filter((i) => i !== item);
    setData(newArr);
  };

  const handleUpdate = () => {
    if (selectedItem) {
      const updatedList = list.map((item) =>
        item === selectedItem ? { name, email } : item
      );
      setData(updatedList);
      setSelectedItem(null);
      setIsEdit(false);
      setName("");
      setEmail("");
    }
  };

  return (
    <>
      <Grid size={12}>
        <Box className="p-1">
          <TypoGraphy variant="h2" component={"h2"}>
            {"To Do List 2 A"}
          </TypoGraphy>
        </Box>
        <Divider />

        <Box className="p-3">
          <Grid size={12}>
            <Stack flexDirection="row" gap={2} alignItems="center">
              <TextField
                label="Name"
                variant="outlined"
                value={name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setName(e.target.value)
                }
              />
              <TextField
                label="Email"
                variant="outlined"
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setEmail(e.target.value)
                }
              />
              {isEdit ? (
                <CustomBtn
                  text="Update Item"
                  variant="contained"
                  className="primary-btn"
                  disabled={!name || !email}
                  onClick={handleUpdate}
                />
              ) : (
                <CustomBtn
                  text="Submit"
                  variant="contained"
                  className="primary-btn"
                  disabled={!name || !email}
                  onClick={handleSubmit}
                />
              )}
            </Stack>
          </Grid>
          <Grid size={12} className={"pb-3"}>
            {
              <List>
                {list.map((item, index) => (
                  <ListItem key={index}>
                    <TypoGraphy variant="body1">{`${index + 1}. ${
                      item.name
                    } - ${item.email}`}</TypoGraphy>
                    <CustomBtn
                      text="Edit"
                      variant="contained"
                      className="secondary-btn ml-2"
                      onClick={() => handleEdit(index)}
                    />
                    <CustomBtn
                      text="Delete"
                      variant="contained"
                      className="secondary-btn"
                      onClick={() => handleDelete(index)}
                    />
                  </ListItem>
                ))}
              </List>
            }
          </Grid>
        </Box>
      </Grid>
    </>
  );
};

export default ToDoList1B;
