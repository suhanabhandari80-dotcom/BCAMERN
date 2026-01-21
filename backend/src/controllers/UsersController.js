class UsersController {
    index(req, res) {
        return res.send('Users controller is working!');
    }
    show(req, res) {
        return res.send(`User ID: ${req.params.id}`);
    }       
    insert(req, res) {
        return res.send('User inserted successfully!');
    }   
    update(req, res) {
        return res.send(`User ID: ${req.params.id} updated successfully!`);
    }   
    delete(req, res) {
        return res.send(`User ID: ${req.params.id} deleted successfully!`);
    }   
}                                   


export default UsersController;