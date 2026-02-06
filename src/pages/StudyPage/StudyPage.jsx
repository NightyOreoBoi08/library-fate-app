import { Link } from 'react-router-dom';
import { usePet } from '../../context/PetContext';
import PetDisplay from '../../components/PetDisplay/PetDisplay';
import ReadingText from '../../assets/ReadingText.png';
import YetToRead from '../../assets/YetToRead.png';
import SelectButton from '../../assets/SelectButton.png';
import HomeButton from '../../assets/HomeButton.png';
import ArthurFlavor from '../../assets/Flavor/ArthurFlavor.png';
import BaumerFlavor from '../../assets/Flavor/BaumerFlavor.png';
import DantesFlavor from '../../assets/Flavor/DantesFlavor.png';
import HeathcliffFlavor from '../../assets/Flavor/HeathcliffFlavor.png';
import IshmaelFlavor from '../../assets/Flavor/IshmaelFlavor.png';
import QuixoteFlavor from '../../assets/Flavor/QuixoteFlavor.png';



const flavorImages = {
  Arthur: ArthurFlavor,
  Baumer: BaumerFlavor,
  Dantes: DantesFlavor,
  Heathcliff: HeathcliffFlavor,
  Ishmael: IshmaelFlavor,
  Quixote: QuixoteFlavor,
};

export default function StudyPage() {
  // Grab the Global State from the Cloud
  const { selectedPet, bondingLevel, incrementBond, petName, bondTarget, savePetName } = usePet();

  // Guard Clause: If they came here directly without picking a pet
  if (!selectedPet) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <img 
          src={YetToRead} 
          alt="Yet To Read" 
          style={{ width: '80%', maxWidth: '400px', marginBottom: '20px' }} 
        />
        <Link to="/select">
          <button 
            style={{
              background: 'none',
              border: 'none',
              padding: '0',
              cursor: 'pointer'
            }}
          >
            <img 
              src={SelectButton} 
              alt="Select Button" 
              style={{ width: '150px', height: 'auto' }} 
            />
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ marginBottom: '20px', marginLeft: '20px', marginRight: '20px' }}>
        <img 
          src={ReadingText} 
          alt="Reading Text" 
          style={{ width: '80%', maxWidth: '400px' }} 
        />
      </div>

      <PetDisplay
        name={petName || selectedPet.name}
        mood={selectedPet.sprite}
        bondingLevel={bondingLevel}
        onBond={incrementBond}
        bondTarget={bondTarget}
        petName={petName}
        onSaveName={savePetName}
        style={{
          width: '100%',
          maxWidth: '300px',
          height: 'auto',
          margin: '0 auto'
        }}
      />

      <br />
      <div style={{ marginTop: '20px' }}>
        {/* Flavor Image Section */}
        {petName && (
          <div style={{ marginTop: '20px' }}>
            <p style={{
              fontSize: '40px',
              color: 'white',
              textShadow: '0 0 10px purple, 0 0 20px purple, 0 0 30px purple',
              fontWeight: 'bold',
              marginTop: '20px'
            }}>
              {petName}
            </p>
            <img 
              src={flavorImages[selectedPet.name]} 
              alt={`${selectedPet.name} Flavor`} 
              style={{ width: '90%', maxWidth: '500px', marginTop: '10px', marginBottom: '10px' }} 
            />
          </div>
        )}

        <img 
          src={YetToRead} 
          alt="Yet To Read" 
          style={{ width: '80%', maxWidth: '400px', marginBottom: '20px' }} 
        />
        <Link to="/">
          <button 
            style={{
              background: 'none',
              border: 'none',
              padding: '0',
              cursor: 'pointer'
            }}
          >
            <img 
              src={HomeButton} 
              alt="Home Button" 
              style={{ width: '150px', height: 'auto' }} 
            />
          </button>
        </Link>
      </div>
    </div>
  );
}
