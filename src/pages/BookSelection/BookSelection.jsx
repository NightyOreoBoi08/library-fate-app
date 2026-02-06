import { useNavigate } from 'react-router-dom';
import bookshelves from '../../assets/Bookshelves.png';
import { usePet } from '../../context/PetContext';
import Arthur from '../../assets/Characters/Arthur.png';
import Baumer from '../../assets/Characters/Baumer.png';
import Dantes from '../../assets/Characters/Dantes.png';
import Heathcliff from '../../assets/Characters/Heathcliff.png';
import Ishmael from '../../assets/Characters/Ishmael.png';
import Quixote from '../../assets/Characters/Quixote.png';
import ArthurText from '../../assets/Characters/ArthurText.png';
import BaumerText from '../../assets/Characters/BaumerText.png';
import DantesText from '../../assets/Characters/DantesText.png';
import HeathcliffText from '../../assets/Characters/HeathcliffText.png';
import IshmaelText from '../../assets/Characters/IshmaelText.png';
import QuixoteText from '../../assets/Characters/QuixoteText.png';

// Note: imports go up 2 levels:  BookSelection -> pages -> src -> context

export default function BookSelection() {
  const navigate = useNavigate();
  const { selectThePet } = usePet();

  // Our 6 hardcoded pets
  const pets = [
    { id: 1, name: 'Arthur', sprite: Arthur, text: ArthurText },
    { id: 2, name: 'Baumer', sprite: Baumer, text: BaumerText },
    { id: 3, name: 'Dantes', sprite: Dantes, text: DantesText },
    { id: 4, name: 'Heathcliff', sprite: Heathcliff, text: HeathcliffText },
    { id: 5, name: 'Ishmael', sprite: Ishmael, text: IshmaelText },
    { id: 6, name: 'Quixote', sprite: Quixote, text: QuixoteText }
  ];

  const handleSelect = (pet) => {
    // 1. Tell the Cloud "We picked this one!"
    selectThePet(pet);
    // 2. Move to the next room
    navigate('/study');
  };

  return (
    <div style={{ padding: '10px 5px', textAlign: 'center' }}>
          <div className="bookshelves-container">
        <img src={bookshelves} alt="Bookshelves" className="bookshelves" width="1000px" height="500px"/>
      </div>
      <div style={{
        display: 'flex',
        gap: '40px',
        justifyContent: 'center',
        flexWrap: 'wrap'
      }}>
        {pets.map(pet => (
          <button
            key={pet.id}
            onClick={() => handleSelect(pet)}
            style={{
              padding: '20px',
              fontSize: '20px',
              cursor: 'pointer',
              background: 'none',
              border: 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            <img src={pet.sprite} alt={pet.name} style={{ width: '150px', height: '150px', borderRadius: '50%' }} />
            <img src={pet.text} alt={`${pet.name} Text`} style={{ width: '150px', marginTop: '10px' }} />
          </button>
        ))}
      </div>
    </div>
  );
}
