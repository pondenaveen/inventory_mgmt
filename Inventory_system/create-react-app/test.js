<Grid item xs={12} sm={6}>
    <InputLabel htmlFor="status" style={{ fontWeight: "bold", color: "black" }}>
        Condition Status<span className="text-danger" style={{ color: 'red' }}> *</span>
    </InputLabel>
    <FormControl variant="outlined" fullWidth required>
        <Select
            name="status"
            value={selectedOfficeAsset.status || ''}
            onChange={handleInputChange}
            displayEmpty
        >
            <MenuItem value="" disabled>
                <em>Select Status</em>
            </MenuItem>
            <MenuItem value="Operational">Operational</MenuItem>
            <MenuItem value="Non-Operational">Non-Operational</MenuItem>
            <MenuItem value="Damaged">Damaged</MenuItem>
            {/* <MenuItem value="Moved_to_inventory">Moved To Inventory</MenuItem> */}

        </Select>
    </FormControl>
</Grid>