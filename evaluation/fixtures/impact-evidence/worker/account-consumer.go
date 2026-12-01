package worker

type AccountChanged struct {
	AccountID string `json:"accountId"`
}

func consumeAccountChanged(event AccountChanged) string {
	return event.AccountID
}
