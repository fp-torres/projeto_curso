

interface MensagemProps {
    mensagem: string;
}

const Mensagem: React.FC<MensagemProps> = (props: { mensagem: string }) => (
    <div>
        {props.mensagem}
    </div>
)
const MeuComponente = () => (
    <div>
        <Mensagem mensagem="Olá, este é o meu componente!" />
    </div>
);

export default MeuComponente;
