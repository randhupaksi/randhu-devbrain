package account

func TestGetAccountReturnsRequiredIdentifierAndName(t *testing.T) {
	got := getAccountFixture("acct-17")
	if got.AccountID != "acct-17" || got.Name == "" {
		t.Fatal("account response must keep the identifier and display name")
	}
}
