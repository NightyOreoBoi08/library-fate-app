import { useState } from 'react';
import styles from './PetDisplay.module.css';
import ArthurText from '../../assets/Characters/ArthurText.png';
import BaumerText from '../../assets/Characters/BaumerText.png';
import DantesText from '../../assets/Characters/DantesText.png';
import HeathcliffText from '../../assets/Characters/HeathcliffText.png';
import IshmaelText from '../../assets/Characters/IshmaelText.png';
import QuixoteText from '../../assets/Characters/QuixoteText.png';
import BondLevel from '../../assets/BondLevel.png';
import ReadBondButton from '../../assets/ReadBondButton.png';
import RewriteButton from '../../assets/Rewrite.png';

const textImages = {
    Arthur: ArthurText,
    Baumer: BaumerText,
    Dantes: DantesText,
    Heathcliff: HeathcliffText,
    Ishmael: IshmaelText,
    Quixote: QuixoteText
};

function PetDisplay(props) {
    const [tempName, setTempName] = useState("");

    const handleNameSubmit = () => {
        if (tempName.trim()) {
            props.onSaveName(tempName);
        }
    };

    const isReadyToName = props.bondingLevel >= props.bondTarget;
    const isNamed = !!props.petName;

    const getTextStyle = (name) => {
        const baseStyle = {
            fontSize: '40px',
            textShadow: '0 0 10px',
            fontWeight: 'bold'
        };

        switch (name) {
            case 'Arthur':
                return { ...baseStyle, color: 'gold', textShadow: '0 0 10px gold, 0 0 20px gold, 0 0 30px gold' };
            case 'Baumer':
                return { ...baseStyle, color: 'green', textShadow: '0 0 10px green, 0 0 20px green, 0 0 30px green' };
            case 'Dantes':
                return { ...baseStyle, color: 'red', textShadow: '0 0 10px red, 0 0 20px red, 0 0 30px red' };
            case 'Heathcliff':
                return { ...baseStyle, color: 'violet', textShadow: '0 0 10px violet, 0 0 20px violet, 0 0 30px violet' };
            case 'Ishmael':
                return { ...baseStyle, color: 'blue', textShadow: '0 0 10px blue, 0 0 20px blue, 0 0 30px blue' };
            case 'Quixote':
                return { ...baseStyle, color: 'orange', textShadow: '0 0 10px orange, 0 0 20px orange, 0 0 30px orange' };
            default:
                return baseStyle;
        }
    };

    return (
        <div style={{ border: '2px solid #ccc', padding: '20px', margin: '20px', borderRadius: '10px', textAlign: 'center' }}>
            <div style={{ marginBottom: '10px' }}>
                {/* Removed the placeholder text */}
            </div>

            {/* Visualizing the bond */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '10px' }}>
                <img 
                    src={BondLevel} 
                    alt="Bond Level Icon" 
                    style={{ width: '150px' }} 
                />
                <span style={getTextStyle(props.name)}>
                    {props.bondingLevel}
                </span>
            </div>

            <div style={{ margin: '20px' }}>
                <img 
                    src={props.mood} 
                    alt="Pet Mood" 
                    style={{ width: '250px', height: '250px', borderRadius: '50%' }} 
                />
            </div>

            {/* The Interaction */}
            {!isNamed && !isReadyToName && (
                <button 
                    className={styles.btn} 
                    onClick={props.onBond} 
                    style={{
                        background: 'none',
                        border: 'none',
                        padding: '0',
                        cursor: 'pointer'
                    }}
                >
                    <img 
                        src={ReadBondButton} 
                        alt="Bond Button" 
                        style={{ width: '120px', height: 'auto' }} 
                    />
                </button>
            )}

            {/* Naming Section */}
            {!isNamed && isReadyToName && (
                <div style={{ marginTop: '20px' }}>
                    <p style={{
                        fontSize: '30px',
                        color: 'white',
                        textShadow: '0 0 10px purple, 0 0 20px purple, 0 0 30px purple',
                        fontWeight: 'bold'
                    }}>
                        You&apos;ve understood their tragedy enough.
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginTop: '10px' }}>
                        <input
                            type="text"
                            value={tempName}
                            onChange={(e) => setTempName(e.target.value)}
                            placeholder="Enter name..."
                            style={{ padding: '5px', fontSize: '16px' }}
                        />
                        <button 
                            onClick={handleNameSubmit} 
                            style={{
                                background: 'none',
                                border: 'none',
                                padding: '0',
                                cursor: 'pointer'
                            }}
                        >
                            <img 
                                src={RewriteButton} 
                                alt="Save Name Button" 
                                style={{ width: '120px', height: 'auto' }} 
                            />
                        </button>
                    </div>
                </div>
            )}

            {isNamed && (
                <div style={{ marginTop: '20px' }}>
                    <p style={{
                        fontSize: '40px',
                        color: 'white',
                        textShadow: '0 0 10px purple, 0 0 20px purple, 0 0 30px purple',
                        fontWeight: 'bold',
                        marginBottom: '10px'
                    }}>
                        {props.petName}
                    </p>
                    <p style={{
                        fontSize: '20px',
                        color: 'white',
                        textShadow: '0 0 5px gray',
                        fontStyle: 'italic'
                    }}>
                        {props.flavorText}
                    </p>
                </div>
            )}
        </div>
    );
}
export default PetDisplay;
