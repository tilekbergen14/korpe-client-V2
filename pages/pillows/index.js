import { useState, useEffect } from "react";
import {
  Select,
  MenuItem,
  Typography,
  Box,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import axios from "axios";

export default function Index(props) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [total, setTotal] = useState("");
  const [length, setLength] = useState("");
  const [weight, setWeight] = useState("");
  const [quantity, setQuantity] = useState("");

  const [items, setItems] = useState(props.items);
  const [pillow, setPillow] = useState(props.pillow);
  const [materials, setMaterials] = useState(props.materials);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [adding, setAdding] = useState("");
  const [isAdmin, setIsAdmin] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedMaterial, setSelectedMaterial] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user?.role === "admin") {
      setIsAdmin(true);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));

    try {
      const response = await axios.post(
        `${process.env.server}/pillow`,
        { name, price, length, id: selectedIndex, weight, quantity, selectedItem, selectedMaterial },
        {
          headers: {
            authorization: "Bearer " + user.token,
          },
        }
      );

      if (selectedIndex) {
        setPillow(
          pillow.map((item) =>
            item._id === selectedIndex ? { ...response.data } : item
          )
        );
      } else {
        const newItem = response.data;
        setPillow([...pillow, newItem]);
      }
      setName("");
      setPrice("");
      setLength("");
      setQuantity("");
      setWeight("");
      setAdding("");
      setSelectedItem(null);
      setSelectedMaterial(null);
      setSelectedIndex(null);
    } catch (error) {
      console.error("Error adding/updating item:", error);
    }
  };

  // Function to set inputs when a row is clicked
  const handleRowClick = (item, index) => {
    setName(item.name);
    setPrice(item.price);
    setLength(item.length);
    setWeight(item.weight);
    setQuantity(item.quantity);
    setSelectedIndex(item._id);
   const selectedItem = items.find(i => i._id === item.item?._id);
  setSelectedItem(selectedItem || null);

  // Find the corresponding material from the materials list
  const selectedMaterial = materials.find(m => m._id === item.material?._id);
  setSelectedMaterial(selectedMaterial || null);
  };

  return (
    <Box display="flex" height="100vh">
      {/* Table on the Left (60%) */}
      <Box
        flex={6}
        bgcolor="white"
        display="flex"
        flexDirection="column"
        alignItems="center"
        p={4}
      >
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          width="90%"
        >
          <Typography variant="h4" gutterBottom>
            Дайын тауарлар тізімі
          </Typography>
          {isAdmin && (
            <Button
              variant="contained"
              color="success"
              onClick={() => {
                setName("");
                setPrice("");
                setLength("");
                setQuantity("");
                setWeight("");
                setSelectedIndex(null);
              }}
            >
              Қосу
            </Button>
          )}
        </Box>
        <TableContainer component={Paper} sx={{ maxWidth: "90%" }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>
                  <strong>Атауы</strong>
                </TableCell>
                <TableCell>
                  <strong>Бағасы (₸)</strong>
                </TableCell>
                <TableCell>
                  <strong>Мата</strong>
                </TableCell>
                <TableCell>
                  <strong>Ұзындығы (М)</strong>
                </TableCell>
                <TableCell>
                  <strong>Шикізат</strong>
                </TableCell>
                <TableCell>
                  <strong>Салмағы (КГ)</strong>
                </TableCell>
                <TableCell>
                  <strong>Штук (ШТ)</strong>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {pillow.length > 0 ? (
                pillow.map((item, index) => (
                  <TableRow
                    key={index}
                    onClick={() => handleRowClick(item, index)}
                    sx={{
                      cursor: "pointer",
                      backgroundColor:
                        selectedIndex === index ? "#e3f2fd" : "inherit",
                    }}
                  >
                    <TableCell>{item.name}</TableCell>
                    <TableCell>{item.price}₸</TableCell>
                    <TableCell>{item.item?.name}</TableCell>
                    <TableCell>{item.length}м</TableCell>
                    <TableCell>{item.material?.name}</TableCell>
                    <TableCell>{item.weight}кг</TableCell>
                    <TableCell>{item.quantity}шт</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={2} align="center">
                    Элементтер жоқ
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      {/* Form on the Right (40%) */}
      <Box
        flex={4}
        bgcolor="#f5f5f5"
        p={4}
        display="flex"
        flexDirection="column"
        alignItems="center"
      >
        <Typography variant="h4" gutterBottom>
          {selectedIndex === null
            ? "Дайын тауар қосу"
            : "Дайын тауар ақпараттарын өзгерту"}
        </Typography>
        <form onSubmit={handleSubmit} style={{ width: "100%" }}>
          <TextField
            label="Атауы"
            variant="outlined"
            fullWidth
            margin="normal"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            disabled={!isAdmin}
          />
          <TextField
            label="Бағасы"
            type="number"
            variant="outlined"
            fullWidth
            margin="normal"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
          <Dropdown
            title="Мата"
            data={items}
            selected={selectedItem}
            setSelected={setSelectedItem}
          />
          <TextField
            label="Ұзындығы"
            type="number"
            variant="outlined"
            fullWidth
            margin="normal"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            required
          />
          <Dropdown
              title="Шикізат"
              data={materials}
              selected={selectedMaterial}
              setSelected={setSelectedMaterial}
          />
          <TextField
            label="Салмағы"
            type="number"
            variant="outlined"
            fullWidth
            margin="normal"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            required
          />
          <TextField
            label="Штук"
            type="number"
            variant="outlined"
            fullWidth
            margin="normal"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
          />
          {!isAdmin && (
            <TextField
              label="Жаңадан қосу"
              type="number"
              variant="outlined"
              fullWidth
              margin="normal"
              value={adding}
              onChange={(e) => setAdding(e.target.value)}
              required
            />
          )}
          <Button type="submit" variant="contained" color="success" fullWidth>
            {selectedIndex === null ? "Қосу" : "Өзгерту"}
          </Button>
        </form>
      </Box>
    </Box>
  );
}

const Dropdown = ({ title, data, selected, setSelected }) => (
  <Box width={"100%"}>
    <Select
      fullWidth
      value={selected || ""}
      onChange={(e) => setSelected(e.target.value)}
      displayEmpty
    >
      <MenuItem value="">Таңдаңыз</MenuItem>
      {data.map((item) => (
        <MenuItem key={item._id} value={item}>
          {item.name}
        </MenuItem>
      ))}
    </Select>
  </Box>
);

export const getStaticProps = async () => {
  try {
    const [pillowRes, itemsRes, materialsRes] = await Promise.all([
      axios.get(`${process.env.server}/pillow`),
      axios.get(`${process.env.server}/item`),
      axios.get(`${process.env.server}/material`),
    ]);

    const items = (itemsRes.data || []).map(i => ({
      _id: i._id,
      name: i.name,
    }));

    const materials = (materialsRes.data || []).map(m => ({
      _id: m._id,
      name: m.name,
    }));

    return {
      props: {
        pillow: pillowRes.data || [],
        items,
        materials,
      },
      revalidate: 10,
    };
  } catch (err) {
    console.error(err);
    return {
      notFound: true,
    };
  }
};

