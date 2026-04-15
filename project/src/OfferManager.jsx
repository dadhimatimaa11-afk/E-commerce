import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Stack
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

function OfferManager() {
  const [mobile, setMobile] = useState("");
  const [offers, setOffers] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = () => {
    axios.get("http://localhost:5000/api/offer")
      .then(res => setOffers(res.data))
      .catch(err => console.error(err));
  };

  const saveOffer = () => {
    // ✅ Validation: 10 digit only
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      alert("Please enter a valid 10-digit mobile number starting with 6-9");
      return;
    }

    // ✅ Duplicate check
    if (offers.some(o => o.mobile === mobile)) {
      alert("This mobile number is already saved");
      return;
    }

    axios.post("http://localhost:5000/api/offer", { mobile })
      .then(() => {
        setMobile("");
        fetchOffers();
      })
      .catch(err => console.error(err));
  };

  const deleteOffer = (id) => {
    axios.delete(`http://localhost:5000/api/offer/${id}`)
      .then(() => fetchOffers())
      .catch(err => console.error(err));
  };

  const updateOffer = () => {
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      alert("Please enter a valid 10-digit mobile number starting with 6-9");
      return;
    }

    axios.put(`http://localhost:5000/api/offer/${editId}`, { mobile })
      .then(() => {
        setMobile("");
        setEditId(null);
        fetchOffers();
      })
      .catch(err => console.error(err));
  };

  return (
    <Card sx={{ maxWidth: 500, margin: "30px auto", boxShadow: 3 }}>
      <CardContent>
        <Typography variant="h5" color="primary" gutterBottom>
          📱 Customer Mobile Numbers
        </Typography>

        <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
          <TextField
            label="Enter 10-digit mobile number"
            variant="outlined"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            fullWidth
          />
          {editId ? (
            <Button variant="contained" color="warning" onClick={updateOffer}>
              Update
            </Button>
          ) : (
            <Button variant="contained" color="success" onClick={saveOffer}>
              Save
            </Button>
          )}
        </Stack>

        <Typography variant="h6" sx={{ mt: 2 }}>
          Saved Numbers:
        </Typography>
        <List>
          {offers.map((offer) => (
            <ListItem
              key={offer._id}
              secondaryAction={
                <>
                  <IconButton
                    edge="end"
                    color="primary"
                    onClick={() => { setEditId(offer._id); setMobile(offer.mobile); }}
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton
                    edge="end"
                    color="error"
                    onClick={() => deleteOffer(offer._id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </>
              }
            >
              <ListItemText primary={offer.mobile} />
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
}

export default OfferManager;
