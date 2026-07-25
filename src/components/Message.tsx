type Props = {
  firstname: string;
  lastname: string;
  email?: string;
  phone?: number;
};

function Message(props: Props) {
  return (
   
    <>
      <p>
        Hello {props.firstname} {props.lastname}, bienvenue sur notre plateforme
        !
      </p>
      {props.email && <p>Votre email est : {props.email}</p>}
      {props.phone && <p>Votre numero est: {props.phone} </p>}
    </>
  
  );
}

export default Message;
