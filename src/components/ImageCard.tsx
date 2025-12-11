import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import './ImageCard.css';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

interface ImageCardProps {
  name?: string;
  firstName?: string;
  lastName?: string;
  imgSrc?: string;
  qualification?: string;
  description?: string;
}

export default function ImageCard({ name, firstName, lastName, imgSrc, qualification, description }: ImageCardProps) {
  const navigate = useNavigate();

  const moreAboutDoctor = (doctorName: string | undefined) => {
    if (doctorName) {
      navigate("/AboutDoctor", { state: { doctorName } });
    }
  };

  return (
    <Card
      className="image-card"
      sx={{
        width: '300px',
        height: '380px',
        borderRadius: '20px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <CardMedia
        component="img"
        alt={name}
        height="140"
        image={imgSrc || "https://via.placeholder.com/300x140.png?text=Doctor+Image"}
      />

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h6" component="div" noWrap>
          {`${firstName ?? ""} ${lastName ?? ""}`.trim() || "Unknown Doctor"}
        </Typography>

        <Typography variant="subtitle2" color="text.secondary" sx={{ minHeight: '20px' }}>
          {qualification || "No qualification available"}
        </Typography>

        {/* Truncated Description */}
        <Typography variant="body2" color="text.secondary" className="card-description">
          {description || "No description provided."}
        </Typography>
      </CardContent>

      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small" onClick={() => moreAboutDoctor(name)}>Learn More</Button>
      </CardActions>
    </Card>
  );
}
